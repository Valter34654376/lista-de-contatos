import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Contact { id: string; name: string; email: string; phone: string; }
interface ContactsState { contacts: Contact[]; }
const initialState: ContactsState = { contacts: [] };

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => { state.contacts.push(action.payload); },
    removeContact: (state, action: PayloadAction<string>) => { state.contacts = state.contacts.filter(c => c.id !== action.payload); },
    editContact: (state, action: PayloadAction<Contact>) => {
      const index = state.contacts.findIndex(c => c.id === action.payload.id);
      if (index >= 0) state.contacts[index] = action.payload;
    },
  },
});

export const { addContact, removeContact, editContact } = contactsSlice.actions;
export default contactsSlice.reducer;
