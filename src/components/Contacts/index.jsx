import { useState, useEffect } from 'react';

import './Contacts.scss'

export const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  
  useEffect(() => {
    const contacts = localStorage.getItem("contacts");
    console.log(JSON.parse(contacts));
    contacts && setContacts(JSON.parse(contacts));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const contacts = localStorage.getItem("contacts");
  };

  return (
    <div className='contacts'>
      <div className='contacts__content'>
        <h1 className='title'>Contacts</h1>
        <ul className='list'>
          {contacts.map((contact, id) => 
            <li key={`contact-${id}`}>
              <input readOnly value={contact.firstName} />
              <input readOnly value={contact.lastName} />
              <input readOnly value={contact.email} />
              <input readOnly value={contact.phone} />
              <div className='buttons'>
                <button className='edit'>Edit the contact</button>
                <button className='delete'>Delete a contact</button>
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
};
