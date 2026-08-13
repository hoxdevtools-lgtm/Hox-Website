import { CONTACT } from './site.js';

/**
 * These answers are mirrored by the FAQPage JSON-LD in index.html. Google
 * ignores (and can penalise) FAQ markup whose answers aren't visible on the
 * page, so edit both together.
 */
export const FAQS = [
    {
        question: 'What is Hox Infotech?',
        answer: (
            <p>
                <strong>Hox Infotech</strong> (often searched simply as “Hox”) is a technology training and
                software development company. Hox Infotech runs job-ready courses in Flutter, MERN Stack, Data
                Science, Python, Java/J2EE, UI/UX design and digital marketing, and also builds custom web,
                mobile and EdTech software for businesses and schools.
            </p>
        ),
    },
    {
        question: 'What courses does Hox Infotech offer?',
        answer: (
            <p>
                Hox Infotech offers Flutter Development, MERN Stack, Data Science, Python Programming,
                Java&nbsp;|&nbsp;J2EE Programming, UI/UX Design and Digital Marketing. Every Hox course includes
                live classes, real-world projects and placement assistance.
            </p>
        ),
    },
    {
        question: 'What is the Hox AI Tutor?',
        answer: (
            <p>
                Hox AI Tutor is the EdTech platform built by Hox Infotech for schools. It gives students AI-guided
                learning support and gives teachers and administrators a connected school management experience.
            </p>
        ),
    },
    {
        question: 'Does Hox Infotech provide placement assistance?',
        answer: (
            <p>
                Yes. Hox Infotech provides 100% placement assistance, including portfolio building through real
                projects, interview preparation and career guidance from certified trainers and industry experts.
            </p>
        ),
    },
    {
        question: 'How do I contact Hox Infotech?',
        answer: (
            <p>
                You can contact Hox Infotech by email at{' '}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, by phone at{' '}
                <a href={`tel:${CONTACT.phoneHref}`}>+91&nbsp;9995550353</a>, or through the WhatsApp chat button
                on this page.
            </p>
        ),
    },
];
