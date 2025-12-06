import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../app/store';
import { ContactItem } from './ContactItem';
import { ContactForm } from './ContactForm';

export const ContactList: React.FC = () => {
  const contacts = useSelector((state: RootState) => state.contacts.contacts);
  const [editingContact, setEditingContact] = useState<any>(null);

  return (
    <div>
      {editingContact && <ContactForm existingContact={editingContact} onClose={() => setEditingContact(null)} />}
      <ContactForm />
      {contacts.length === 0 ? <p>Nenhum contato adicionado ainda.</p> :
        contacts.map(contact => <ContactItem key={contact.id} contact={contact} onEdit={setEditingContact} />)}
    </div>
  );
};
