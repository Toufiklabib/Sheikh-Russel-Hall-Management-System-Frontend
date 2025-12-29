import axios from "axios";





const instance = axios.create({
  baseURL: 'https://sheikh-russel-hall-management-system.onrender.com',

});

const useAxiosPublic = () => {
  return instance;
};

export default useAxiosPublic;