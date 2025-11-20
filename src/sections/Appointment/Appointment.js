import React from 'react';
import './Appointment.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import {AiFillHome} from "react-icons/ai";
import ContactForm from '../../components/ContactForm/ContactForm';

const Appointment = () => {

    const mapLink = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2939.042434434939!2d21.14953597648949!3d42.55788291738303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13537fb6d65bfc43%3A0xdc0f2af4f0b15f0e!2sDENTAL-V!5e0!3m2!1sen!2s!4v1705583945721!5m2!1sen!2s'

    return (
        <section className='appointment-section pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5 col-md-6">
                        <div className="google-map">
                            <iframe 
                                title='Dental-V Location' 
                                src={mapLink}
                                width="100%" 
                                height="400" 
                                style={{border:0}} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>

                            <div className="location-name">
                                <AiFillHome />
                                <p>Dental-V, Prishtinë 10000, Kosovë</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 col-md-6">
                        <div className="appointment-form-area">
                            <SectionTitle 
                            subTitle="REZERVO TAKIM"
                            title="Kujdesi në Dental-V është kënaqësi"
                            description="Na vizitoni në klinikën tonë moderne në Prishtinë për shërbime dentare të cilësisë më të lartë. Plotësoni formularin për të rezervuar një takim me specialistët tanë."/>

                            <ContactForm />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Appointment;