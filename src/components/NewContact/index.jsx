import { useState, useEffect } from 'react';

import './NewContact.scss'

const DEFAULT_CONTACT_DATA = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  }

export const NewContact = () => {
  const [newContact, setNewContact] = useState(DEFAULT_CONTACT_DATA);
  const [isDisabledBtn, setIsDisabledBtn] = useState(true);
  
  const isDisabled = () => !newContact.firstName ||
    !newContact.lastName ||
    !newContact.email ||
    !newContact.phone;
  
  useEffect(() => {
    setIsDisabledBtn(isDisabled());
  }, [newContact]);

  const handleInput = (e) => {
    setNewContact(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const contacts = localStorage.getItem("contacts");

    localStorage.setItem(
      "contacts",
      JSON.stringify(contacts === null ? [newContact] : [...(JSON.parse(contacts)), newContact])
    );
    setNewContact(DEFAULT_CONTACT_DATA);
  };

  return (
    <div className='home'>
      <div className='home__form'>
        <h1 className='title'>Add New Contact</h1>
        <form className='inputs'>
          <input
            className='firstName'
            type='text'
            placeholder='Enter your First Name...'
            name='firstName'
            value={newContact.firstName}
            onChange={handleInput}
          />
          <input
            className='lastName'
            type='text'
            placeholder='Enter your Last Name...'
            name='lastName'
            value={newContact.lastName}
            onChange={handleInput}
          />
          <input
            className='email'
            type='text'
            placeholder='Enter your Email...'
            name='email'
            value={newContact.email}
            onChange={handleInput}
          />
          <input
            className='phone'
            type='text'
            placeholder='Enter your Phone...'
            name='phone'
            value={newContact.phone}
            onChange={handleInput}
          />
          <div className='buttons'>
            <button
              className='add'
              onClick={handleSubmit}
              disabled={isDisabledBtn}
            >
              Add to contact
            </button>
            {/* <button className='edit'>Edit the contact</button>
            <button className='delete'>Delete a contact</button> */}
          </div>
        </form>
      </div>
    </div>
  )
};
