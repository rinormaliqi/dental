import React from 'react';
import './ContactForm.scss';
import icon from '../../assets/banner/icons/Calling.png';

const ContactForm = () => {
    return (
        <form>
            <div className="row">
                <div className="col-lg-6">
                    <div className="form-group">
                        <label>Emri i Plotë</label>
                        <input type="text" className="form-control" placeholder="Shkruani emrin tuaj..." />
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="form-group">
                        <label>Adresa E-mail</label>
                        <input type="email" className="form-control" placeholder="Shkruani adresën e emailit..." />
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="form-group">
                        <label>Shërbimi i Dëshiruar</label>
                        <select className="form-control">
                            <option>Zgjidhni shërbimin</option>
                            <option>Kontrollë dhe Pastrim</option>
                            <option>Zbardhje Dentare</option>
                            <option>Mbushje Estetike</option>
                            <option>Implant Dentar</option>
                            <option>Protetikë Dentare</option>
                            <option>Trajtim Kanali</option>
                            <option>Ortodonci</option>
                            <option>Kirurgji Dentare</option>
                        </select>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="form-group">
                        <label>Departamenti</label>
                        <select className="form-control">
                            <option>Zgjidhni departamentin</option>
                            <option>Stomatologji e Përgjithshme</option>
                            <option>Stomatologji Estetike</option>
                            <option>Ortodonci</option>
                            <option>Kirurgji Dentare</option>
                            <option>Protetikë</option>
                            <option>Periodontologji</option>
                            <option>Endodonci</option>
                        </select>
                    </div>
                </div>
                <div className="col-lg-12">
                    <div className="form-group">
                        <label>Mesazhi</label>
                        <textarea className="form-control" placeholder='Shkruani mesazhin tuaj këtu...' rows="3"></textarea>
                    </div>
                </div>

                <div className="col-lg-6">
                    <button type="submit" className="btn appointment-btn">Rezervo takimin</button>
                </div>
                <div className="col-lg-6">
                    <div className="appointment-call">
                        <div className='icon'>
                            <img src={icon} alt="telefon" />
                        </div>
                        <div className='call-text'>
                            <p>Emergjencë Dentare 24H</p>
                            <h6>+383 44 234 558</h6>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default ContactForm;