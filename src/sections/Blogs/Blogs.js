import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import './Blogs.scss';
import BlogCard from '../../components/BlogCard/BlogCard';
import BlogData from './BlogData';

const Blogs = () => {

    return (
        <section className='pt-100 pb-70 blog-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle
                    subTitle="Blogu ynë"
                    title="Qëndro i informuar me lajmet tona më të fundit"
                />

                <div className="row">
                    {
                        BlogData.map((blog, index) => <BlogCard key={index} blog={blog} />)
                    }
                </div>
            </div>
        </section>
    );
};

export default Blogs;