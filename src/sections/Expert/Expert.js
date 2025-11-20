import React from 'react';
import './Expert.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { BsFillCheckCircleFill } from "react-icons/bs";
import expertImg from '../../assets/expert.png';

const Expert = () => {
    return (
        <section className='expert-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6">
                        <div className="expert-text">
                            <SectionTitle 
                                subTitle="Ekspertë në Stomatologji"
                                title="Stomatologji e klasit të parë, nga dentistët më të mirë."
                                description="Me një ekip të përvojësuar dhe teknologji të avancuar, ne ofrojmë kujdes dentar të cilësisë më të lartë. Përvoja jonë e gjerë na lejon të trajtojmë çdo problem oral me precizion dhe profesionalizëm."
                            />

                            <ul>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Ekip dentar me cilësi të lartë
                                </li>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Shërbime dentare me teknologji të avancuar
                                </li>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Çmime konkurruese për të gjitha trajtimET
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="expert-img">
                            <img src={expertImg} alt="Stomatolog ekspert" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Expert;