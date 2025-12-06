import React from 'react';
import { Contact, removeContact } from './contactsSlice';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px;
  border-bottom: 1px solid #ccc;
`;

const Buttons = styled.div`
  display: flex;
  gap: 5px;
`;

const Button = styled.button<{ variant?: 'edit' | 'remove' }>`
  padding: 8px 16px;
  cursor: pointer;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  color: #fff;
  background-color: ${(props) => (props.variant === 'remove' ? '#f44336' : '#4caf50')};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${(props) => (props.variant === 'remove' ? '#da2c2c' : '#45a049')};
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(1px);
    box-shadow: 0 2px 3px rgba(0, 0, 0, 0.2);
  }
`;

interface Props {
  contact: Contact;
  onEdit: (contact: Contact) => void;
}

export const ContactItem: React.FC<Props> = ({ contact, onEdit }) => {
  const dispatch = useDispatch();

  return (
    <Item>
      <div>
        <strong>{contact.name}</strong> <br />
        {contact.email} <br />
        {contact.phone}
      </div>
      <Buttons>
        <Button onClick={() => onEdit(contact)}>Editar</Button>
        <Button variant="remove" onClick={() => dispatch(removeContact(contact.id))}>
          Remover
        </Button>
      </Buttons>
    </Item>
  );
};
