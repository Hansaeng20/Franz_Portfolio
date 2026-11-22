
export type GalleryItem = {
    id: number
    title: string
    category: string
    image: string
    /** Where the screenshot shows up: an Affordahomes tab, or the untabbed other-projects grid. */
    section: GallerySection
}

export type GallerySection = 'features' | 'behind-the-scenes' | 'other'

/** Tabs shown for Affordahomes, in order. */
export const affordahomesTabs: { id: GallerySection; label: string }[] = [
    { id: 'features', label: 'Features' },
    { id: 'behind-the-scenes', label: 'Behind the scenes' },
]

export const gallery: GalleryItem[] = [
    {
        id: 7,
        title: 'Property Listings',
        category: 'Affordahomes · Public site',
        image: '/gallery/public-property.png',
        section: 'features',
    },
    {
        id: 8,
        title: 'Client Dashboard',
        category: 'Affordahomes · Client portal',
        image: '/gallery/client-dashboard.png',
        section: 'features',
    },
    {
        id: 9,
        title: 'Admin Dashboard',
        category: 'Affordahomes · Admin portal',
        image: '/gallery/admin-dashboard.png',
        section: 'features',
    },
    {
        id: 10,
        title: 'Agent Dashboard',
        category: 'Affordahomes · Agent portal',
        image: '/gallery/agent-dashboard.png',
        section: 'features',
    },
    {
        id: 11,
        title: 'Property Management',
        category: 'Affordahomes · Agent portal',
        image: '/gallery/agent-property.png',
        section: 'features',
    },
    {
        id: 12,
        title: 'Site Visit Scheduling',
        category: 'Affordahomes · Agent portal',
        image: '/gallery/site-visit.png',
        section: 'features',
    },
    {
        id: 13,
        title: 'Client Appointment Slip',
        category: 'Affordahomes · Agent portal',
        image: '/gallery/cas-slip.png',
        section: 'features',
    },
    {
        id: 1,
        title: 'Backend Development',
        category: 'Affordahomes · Laravel / PHP',
        image: '/gallery/Backend.png',
        section: 'behind-the-scenes',
    },
    {
        id: 2,
        title: 'REST API Testing',
        category: 'Affordahomes · Postman',
        image: '/gallery/Postman2.png',
        section: 'behind-the-scenes',
    },
    {
        id: 3,
        title: 'Production Deployment',
        category: 'Affordahomes · Linux / Nginx',
        image: '/gallery/Prod1.png',
        section: 'behind-the-scenes',
    },
    {
        id: 4,
        title: 'Database Design & Querying',
        category: 'Affordahomes · MySQL / SQL',
        image: '/gallery/Database.png',
        section: 'behind-the-scenes',
    },
    {
        id: 5,
        title: 'Laplogic',
        category: 'Sim Racing Analytics Platform',
        image: '/gallery/Laplogic.png',
        section: 'other',
    },
    {
        id: 6,
        title: 'Pamana Beach House',
        category: 'Web Development · Live Website',
        image: '/gallery/Pamana.png',
        section: 'other',
    },
]
