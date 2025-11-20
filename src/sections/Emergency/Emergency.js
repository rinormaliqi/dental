import React from 'react';
import './Emergency.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import EmergencyImg from '../../assets/emergency.png';
import { Link } from 'react-router-dom';

const Emergency = () => {
    return (
        <section className='emergency-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container-fluid">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6">
                        <div className="emergency-img">
                            <img src={EmergencyImg} alt="Emergjencë Dentare" />
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="emergency-text">
                            <SectionTitle 
                                subTitle="Emergjencë Dentare 24 Orë" 
                                title="Trajtim i butë dhe miqësor nga praktika jonë lokale" 
                                description="Jemi këtu për ju 24/7 për urgjenca dentare. Dhimbje të papritura, dhembë të thyer, infeksione apo çdo problem tjetër oral - ekipi ynë i specializuar është gati për t'ju ofruar kujdes të menjëhershëm dhe efektiv."
                            />

                            <div className="theme-btn">
                                <Link to='/contact'>Rezervo një takim</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Emergency;