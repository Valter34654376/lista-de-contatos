import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { ContactList } from './features/contacts/ContactList';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
`;

const Title = styled.h1`
  text-align: center;
  color: #333;
`;

function App() {
  return (
    <Provider store={store}>
      <Container>
        <Title>Lista de Contatos Melhorada</Title>
        <ContactList />
      </Container>
    </Provider>
  );
}

export default App;
