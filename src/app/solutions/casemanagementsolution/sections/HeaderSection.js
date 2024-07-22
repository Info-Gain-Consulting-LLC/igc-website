import Button from '@/app/components/Button'
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import React from 'react'

export default function HeaderSection() {
    const [showContact, setShowContact] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleFormSubmit = () => {
        // Show the notification after form submission
        setShowContact(false);
        setShowNotification(true);
        };
  return (
    <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10'>
        <div>
            <h2 className='text-3xl font-bold'>Case Management Solution</h2>
            <h4 className='text-xl font-semibold'>Welcome to our comprehensive Case Management Solution, designed to streamline the handling of cases within your organization or institution.</h4>
            <Button name={'Request a Demo'}/>
        </div>
        {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>}
        {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </div>
  )
}
