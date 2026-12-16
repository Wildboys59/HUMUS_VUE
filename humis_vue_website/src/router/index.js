import {createRouter, createWebHistory} from 'vue-router'
import HumisHomepage from '../views/HumisHomepage.vue'
import AboutUs from "@/views/AboutUs.vue";
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import UndergradStudentsLandingPage from "@/views/undergrad-students/UndergradStudentsLandingPage.vue";
import Advising from "@/views/undergrad-students/Advising.vue";
import UndergradStudents from "@/views/undergrad-students/UndergradStudents.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HumisHomepage,
            meta: {
                prettyName: 'Home page',
                hideMe: true,
            }
        },
        {
            path: '/about',
            name: 'about',
            component: AboutUs,
            meta: {
                prettyName: 'About Us',
            }
        },
        {
            path: '/contact-us',
            name: 'contact-us',
            component: ContactUs,
            meta: {
                prettyName: 'Contact Us',
            }
        },
        {
            path: '/undergrad-students',
            name: 'undergrad-students-landing-page',
            component: UndergradStudentsLandingPage,
            redirect: { 'name' : 'page-one-of-undergrad-students-section' },
            children: [
                {
                    path: '',
                    name: 'page-one-of-undergrad-students-section',
                    component: UndergradStudents,
                },
                {
                    path: 'advising',
                    name: 'advising',
                    component: Advising,
                },
            ],
            meta: {
                prettyName: 'Undergrad Students',
            }
        },
        {
            name: 'faculty-and-staff',
            path: '/faculty-and-staff',
            component: FacultyAndStaffLandingPage,
            redirect: {name: 'new-faculty'},
            children: [
                {
                    path: 'new-faculty',
                    name: 'new-faculty',
                    component: NewFaculty,
                },
                {
                    path: 'faculty-listing',
                    name: 'faculty-listing',
                    component: FacultyListing,
                },
                {
                    path: 'staff-listing',
                    name: 'staff-listing',
                    component: StaffListing,
                },
                {
                    path: 'faculty-details/:facultyId',
                    name: 'faculty-details',
                    component: FacultyDetails,
                },
            ],
            meta: {
                prettyName: 'Faculty and Staff',
            }
        }
    ],
})

export default router