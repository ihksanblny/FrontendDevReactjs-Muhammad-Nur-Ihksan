import axios from 'axios';

const BASE_URL = 'https://restaurant-api.dicoding.dev';

export const getRestaurants = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/list`);
        return response.data.restaurants;
    } catch (error) {
        console.error('Error fetching restaurants:', error);
        return [];
    };
}

export const getRestaurantDetail = async (id) => {
    try {
        const response = await axios.get(`${BASE_URL}/detail/${id}`);
        return response.data.restaurant;
    } catch (error) {
        console.error('Error fetching restaurant detail:', error);
        return null;
    }
}

export const searchRestaurants = async (query) => {
    try {
        const response = await axios.get(`${BASE_URL}/search?q=${query}`);
        return response.data.restaurants;
    } catch (error) {
        console.error('Error searching restaurants:', error);
        return [];
    }
};