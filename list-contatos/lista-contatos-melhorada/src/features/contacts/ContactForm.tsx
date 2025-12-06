import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addContact, editContact, Contact } from './contactsSlice';
import styled from 'styled-components';

// 🔹 Styled Components corrigidos
const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  padding: 8px;
  font-size: 16px;
`;

const Button = styled.button`
  padding: 10px;
  font-size: 16px;
  background-color: #4caf50;
  color: white;
  border: none;
  cursor: pointer;
`;

// 🔹 Props do componente
interface Props {
  existingContact?: Contact;
  onClose?: () => void;
}

// 🔹 Componente
export const ContactForm: React.FC<Props> = ({ existingContact, onClose }) => {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (existingContact) {
      setName(existingContact.name);
      setEmail(existingContact.email);
      setPhone(existingContact.phone);
    }
  }, [existingContact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const contact: Contact = {
      id: existingContact?.id || Date.now().toString(),
      name,
      email,
      phone,
    };

    if (existingContact) {
      dispatch(editContact(contact));
    } else {
      dispatch(addContact(contact));
    }

    setName('');
    setEmail('');
    setPhone('');

    if (onClose) onClose();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input value={name} onChange={e => setName(e.target.value)} placeholder="Nome completo" required />
      <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" required />
      <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Telefone" type="tel" required />
      <Button type="submit">{existingContact ? 'Editar Contato' : 'Adicionar Contato'}</Button>
    </Form>
  );
};
