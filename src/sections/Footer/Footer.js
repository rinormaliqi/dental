import React from 'react';
import logo from '../../assets/footer_logo.png';
import './Footer.scss';
import { FaFacebookF, FaInstagram, FaTwitter} from "react-icons/fa";
import { Link } from 'react-router-dom';
import call from '../../assets/footer/calling.png';
import time from '../../assets/footer/time.png';
import location from '../../assets/footer/location.png';

const Footer = () => {

    const footerMenu = [
        {
            'name' : 'Rreth Nesh',
            'link' : '/about'
        },
        {
            'name' : 'Shërbimet Dentare',
            'link' : '/services'
        },
        {
            'name' : 'Stomatologët',
            'link' : '/doctors'
        },
        {
            'name' : 'Blogu',
            'link' : '/blog'
        },
        {
            'name' : 'Pyetjet e Shpeshta',
            'link' : '/faq'
        }
    ];

    const footerContacts = [
        {
            'title': 'Numri i Telefonit',
            'info': '+383 44 234 558',
            'icon': call
        },
        {
            'title': 'Orari i Punës',
            'info': '08:00 - 20:00 (E Hënë - E Shtunë)',
            'icon': time
        },
        {
            'title': 'Adresa e Klinikës',
            'info': 'Dental-V, Prishtinë 10000, Kosovë',
            'icon': location
        }
    ]

    return (
        <footer className='pt-100 pb-70'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-5">
                        <div className="footer-logo">
                            <img src={logo} alt="Dental-V Logo" />
                        </div>
                        <p>Dental-V është një klinikë dentare moderne në Prishtinë që ofron shërbime të cilësisë së lartë në stomatologji estetike, preventivë dhe restauruese.</p>

                        <div className="social-logo">
                            <p>Na ndiqni në</p>
                            <ul>
                                <li><a href="https://facebook.com/dentalv" target="_blank" rel="noopener noreferrer"><FaFacebookF/></a></li>
                                <li><a href="https://twitter.com/dentalv" target="_blank" rel="noopener noreferrer"><FaTwitter/></a></li>
                                <li><a href="https://instagram.com/dentalv" target="_blank" rel="noopener noreferrer"><FaInstagram/></a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-2">
                        <div className="footer-link">
                            <p>Lidhje të Shpejta</p>
                            <ul>
                                {
                                    footerMenu.map((singleMenu, index) => 
                                        <li key={index}>
                                            <Link to={singleMenu.link}>{singleMenu.name}</Link>
                                        </li>
                                    )
                                }
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-5">
                        <div className="footer-contact">
                            <p>Kontakt dhe Informacione</p>

                            {
                                footerContacts.map((footerContact, index) => {
                                    return  <div key={index} className="contact-list">
                                                <div className="contact-icon">
                                                    <img src={footerContact.icon} alt={footerContact.title} />
                                                </div>
                                                <div className="contact-text">
                                                    <p>{footerContact.title}</p>
                                                    <h5>{footerContact.info}</h5>
                                                </div>
                                            </div>
                                })
                            }
                        </div>
                    </div>
                </div>

                <div className="copyright-area">
                    <div className='copy-text'>
                        <p>&copy; Dental-V. Të Gjitha të Drejtat e Rezervuara</p>
                    </div>  
                    <div className='copy-links'>
                        <ul>
                            <li><Link to='/terms'>Kushtet e Përdorimit</Link></li>
                            <li><Link to='/privacy'>Politika e Privatësisë</Link></li>
                        </ul>
                    </div>                          
                </div>
            </div>
        </footer>
    );
};

export default Footer;