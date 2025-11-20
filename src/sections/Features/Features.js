import React from 'react';
import './Features.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import IconList from '../../components/IconList/IconList';
import featuresData from './FeaturesData';

const Features = () => {
    return (
        <section className='section-bg section-common features-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle 
                    subTitle="Veçoritë Tona" 
                    title="Kujdes i specializuar përmes përvojës së gjerë" 
                    description="Në klinikën tonë, kombinojmë përvojën e vjetër me teknologjinë më moderne për t'ju ofruar kujdes dentar të plotë dhe personalizuar. Cilësia dhe rehatia juaj janë prioritetet tona kryesore."
                />

                <div className="row align-items-center">
                    {
                        featuresData.map((singleFeature, index) => 
                            <IconList 
                                key={index}
                                icon={singleFeature.icon} 
                                title={singleFeature.title}
                                description={singleFeature.description}
                            />
                        )
                    }
                </div>
            </div>
        </section>
    );
};

export default Features;
