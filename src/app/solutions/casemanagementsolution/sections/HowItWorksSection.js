import Computer from '@/app/assets/Computer'
import Email from '@/app/assets/Email'
import Message from '@/app/assets/Message'
import Mobile from '@/app/assets/Mobile'
import Phone from '@/app/assets/Phone'
import Ussd from '@/app/assets/Ussd'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'

export default function HowItWorksSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'How it works'}/>
        <h2>Complaint Capture Process:</h2>
        <p>Cases can be lodged in the IGC Case Management System via</p>
        <div className=' flex gap-10 justify-center items-center'>
            <div className='flex gap-2'>
                <Computer className={'h-6 w-6'}/>
                <span>Web Portal</span>
            </div>
            <div className='flex gap-2'>
                <Mobile className={'h-6 w-6'}/>
                <span>Mobile App</span>
            </div>
            <div className='flex gap-2'>
                <Email className={'h-6 w-6'}/>
                <span>Email</span>
            </div>
            <div className='flex gap-2'>
                <Phone className={'h-6 w-6'}/>
                <span>Phone Call</span>
            </div>
            <div className='flex gap-2'>
                <Message className={'h-6 w-6'}/>
                <span>SMS</span>
            </div>
            <div className='flex gap-2'>
                <Ussd className={'h-6 w-6'}/>
                <span>USSD</span>
            </div>
        </div>

    </div>
  )
}
