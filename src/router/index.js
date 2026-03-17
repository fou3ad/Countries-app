import { createRouter, createWebHistory } from "vue-router";
import CountryByName from "@/view/CountryByName.vue";
import DefaultLayout from "@/components/DefaultLayout.vue";
import CountryByCapital from "@/view/CountryByCapital.vue";
import CountryByLanguage from "@/view/CountryByLanguage.vue";
 const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children:[
        {
        path:'name',
        name:'country-by-name',
        component:CountryByName,
        },

        {
        path:'capital',
        name:'country-by-capital',
        component:CountryByCapital,
        },
        {
        path:'language',
        name:'country-by-language',
        component:CountryByLanguage,
        },
        
        {
         path: 'country/:id',
         name: 'country-details',
         component: () => import('@/view/CountryDetails.vue')
        },
          {
         path: 'region',
         name: 'country-by-region',
         component: () => import('@/view/CountryByRegion.vue')
        },


        {
        path: '',
         redirect: { name: 'country-by-name' }
            }

     ]
  }
]


const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;