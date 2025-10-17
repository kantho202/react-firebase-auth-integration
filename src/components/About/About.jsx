import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext/AuthContext';

const About = () => {
    const authInfo = use(AuthContext)
    console.log('about', authInfo)
    return (
        <div>
            this is about
        </div>
    );
};

export default About;