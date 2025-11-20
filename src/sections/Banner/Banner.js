import React from 'react';
import './Banner.scss';
import {Link} from 'react-router-dom';
import icon from '../../assets/banner/icons/Calling.png';
import bannerImg from '../../assets/banner/1.png';
import doctorImg from '../../assets/banner/profile.png';
import bannerPattern from '../../assets/banner/pattern_02.png';
import shapeOne from '../../assets/banner/vector_01.png';
import shapeTwo from '../../assets/banner/vector_02.png';
import shapeThree from '../../assets/banner/vector_03.png';
import shapeFour from '../../assets/banner/pattern.png';

const Banner = () => {

    return (
        <section className='section-bg section-common banner-section'>
            <div className="d-table">
                <div className="d-table-cell">
                    <div className="container">
                        <div className="row">
                            {/* Pjesa e majtë - Teksti dhe informacioni */}
                            <div className="col-lg-6">
                                <div className="banner-text" data-aos="fade-up" data-aos-duration="2000">
                                    <h1>Besoje buzëqeshjen tënde profesionistëve</h1>
<p>Shërbimet tona përfshijnë: implantologji, stomatologji estetike, zbardhje dentare, parandalim dhe kujdes preventiv. Me pajisje digitale dhe qasje personale, ne krijojmë plan trajtimi të personalizuar për çdo pacient.</p>
                                    <div className="banner-bottom">
                                        <div className="theme-btn">
                                            <Link to="/contact">Rezervo një takim</Link>
                                        </div>

                                        <div className="banner-call">
                                            <div className='icon'>
                                                <img src={icon} alt="icon" />
                                            </div>
                                            <div className='call-text'>
                                                <p>Nderhyrje Dentare 24H</p>
                                                <h6>+383 44 234 558</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Pjesa e djathtë - Fotografitë dhe elementët vizualë */}
                            <div className="col-lg-6">
                                <div className="banner-img-area" data-aos="fade-up" data-aos-duration="2000" data-aos-delay="500">
                                    <div className="banner-img">
                                        <img src={bannerImg} alt="model banneri" />
                                    </div>
                                    <div className='info-box'>
                                        <div className="info-img">
                                            <img src={doctorImg} alt="doktor" />
                                        </div>
                                        <div className='info-text'>
                                            <p>Dr. Valon Berani</p>
                                            <p><small>Stomatolog</small></p>
                                        </div>
                                    </div>  

                                    {/* Format Vektoriale */}
                                    <div className="shapes">
                                        <img src={shapeOne} alt="formë" />
                                        <img src={shapeTwo} alt="formë" />
                                        <img src={shapeThree} alt="formë" />
                                        <img src={shapeFour} alt="formë" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Vektori i Pattern-it të Bannerit */}
            <img className='banner-pattern' src={bannerPattern} alt="pattern banneri" />
        </section>
    );
};

export default Banner;