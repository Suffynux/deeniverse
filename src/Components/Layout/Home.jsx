import React from 'react';
import MainLayout from './MainLayout';
import Hero from '../Hero/Hero';
import Paths from '../Home/Paths';
import Foundation from '../Home/Foundation';
import OpenToAll from '../Home/OpenToAll';
import Programmes from '../Home/Programmes';
import World from '../Home/World';
import QuickQuiz from '../Home/QuickQuiz';
import Steps from '../Home/Steps';
import Safety from '../Home/Safety';
import FaqSection from '../Faqs/FaqSection';
import Closing from '../Home/Closing';

const Home = () => (
  <MainLayout>
    <Hero />
    <Paths />
    <Foundation />
    <OpenToAll />
    <Programmes />
    <World />
    <QuickQuiz />
    <Steps />
    <Safety />
    <FaqSection />
    <Closing />
  </MainLayout>
);

export default Home;
