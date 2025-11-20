import React from 'react';
import './Testimonial.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import imgOne from '../../assets/testimonial/1.png';
import imgTwo from '../../assets/testimonial/2.png';
import imgThree from '../../assets/testimonial/3.png';
import TestimoniCard from '../../components/TestimoniCard/TestimoniCard';
import { AiFillStar } from "react-icons/ai";
import Slider from "react-slick";

const Testimonial = () => {

    const testimonails = [
        {
            'img': imgOne,
            'name': 'Anisa Krasniqi',
            'description': 'Shërbim i shkëlqyer dhe staf shumë profesional! E gjithë përvoja ishte e rehatshme dhe pa dhimbje. Buzëqeshja ime duket fantastike falë punës së tyre të cilësore.',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'img': imgTwo,
            'name': 'Drini Berisha',
            'description': 'Nuk mund të jem më i kënaqur me rezultatet! Doktorët janë shumë të kujdesshëm dhe të shkathët. E rekomandoj këtë klinikë për kujdesin e shkëlqyer dentar.',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'img': imgThree,
            'name': 'Elona Hoxha',
            'description': 'Përvoja më e mirë dentare që kam pasur! Ambiente e pastër, pajisje moderne dhe trajtim i shkëlqyer. Vërtetë i vlen çdo penny.',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'img': imgOne,
            'name': 'Artan Gashi',
            'description': 'Si pacient me frikë nga dentistët, mund të them se kjo klinikë më ndryshoi plotësisht pikëpamjen. Stafi është i sjellshëm dhe i shkathët. Highly recommended!',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        }
    ]

    // slider settings
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 3,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 767,
              settings: {
                slidesToShow: 2,
                initialSlide: 2
              }
            },
            {
              breakpoint: 575,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1
              }
            }
        ]
    };

    return (
        <section className='testimonail-section section-bg section-common pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <SectionTitle 
                        subTitle="DËSHMITË E PACIENTËVE"
                        title="Çfarë thonë njerëzit për ne"
                        />
                    </div>
                    <div className="col-lg-6">
                        <p className="pt-5">Lexoni përvojat e vërteta të pacientëve tanë. Kënaqësia e tyre është prova më e mirë e cilësisë së shërbimeve tona dentare dhe kujdesit tonë ndaj çdo detaje.</p>
                    </div>
                </div>

                <Slider {...settings} className="testimoni-slider">
                    {
                        testimonails.map((testimonail, index) => 
                            <TestimoniCard key={index} testimonail={testimonail} />
                        )
                    }
                </Slider>
               
            </div>
        </section>
    );
};

export default Testimonial;