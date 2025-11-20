import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import './Services.scss';
import ServicesData from './ServiceData';
import Service from '../../components/Service/Service';
import { Link } from 'react-router-dom';
import { BsFillArrowRightCircleFill } from "react-icons/bs";


const Services = () => {
    return (
        <section className='service-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-sm-6">
                        <SectionTitle 
                            title="Ndjehu mrekullueshëm për shëndetin oral" 
                            subTitle="Shërbimet Tona"
                        />
                    </div>
                    <div className="col-lg-6 col-sm-6">
                        <p className='service-title-text'>
                            Ofrojmë një gamë të plotë shërbimesh stomatologjike me teknologji të avancuar. 
                            Që nga kujdesi rutinë deri te procedurat estetike, ekipi ynë i ekspertëve 
                            është i përkushtuar për të siguruar shëndetin dhe bukurinë e buzëqeshjes suaj.
                        </p>
                    </div>
                </div>

                <div className="row">
                    {
                        ServicesData.map((singleService, index) => 
                            <Service key={index} serviceList={singleService}/>
                        )
                    }
                </div>
            </div>

            <div className="services-link text-center">
                <Link to='/services'>
                    Shiko të gjithë listën e shërbimeve
                    <BsFillArrowRightCircleFill/>
                </Link>
            </div>
        </section>
    );
};

export default Services;