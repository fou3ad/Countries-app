import { defineStore } from 'pinia'
import axiosClient from '@/services'
export const useCountriesStore = defineStore('countries', {
  state: () => ({
    searchedCountries: [],
    currentCountry: null,      // for details page
    loading: false,
    error: null
  }),

  actions: {
    async searchCountries(keyword) {
      this.loading = true
      this.error = null
      try {
        const { data } = await axiosClient.get(`/name/${keyword}`)
        this.searchedCountries = data
      } catch (err) {
        this.error = err.message
        this.searchedCountries = []
      } finally {
        this.loading = false
      }
    },

    setSearchedCountries(countries) {
      this.searchedCountries = countries || []
    },

    async fetchCountryByCode(code) {
      this.loading = true
      this.error = null
      try {
        const { data } = await axiosClient.get(`/alpha/${code}`)
        this.currentCountry = data[0]   // API returns an array
      } catch (err) {
        this.error = err.message
        this.currentCountry = null
      } finally {
        this.loading = false
      }
    },
      async searchByLanguage(language) {
      this.loading = true
      this.error = null
  try {
    const { data } = await axiosClient.get(`/lang/${language}`)
    this.searchedCountries = Array.isArray(data) ? data : []
  } catch (err) {
    this.error = err.message
    this.searchedCountries = []
  } finally {
    this.loading = false
  }
},
async searchByRegion(region) {
  this.loading = true
  this.error = null
  try {
    const { data } = await axiosClient.get(`/region/${region.toLowerCase()}`)
    this.searchedCountries = Array.isArray(data) ? data : []
  } catch (err) {
    this.error = err.message
    this.searchedCountries = []
  } finally {
    this.loading = false
  }
}
  },


  // Optional getters (not required but handy)
 
})