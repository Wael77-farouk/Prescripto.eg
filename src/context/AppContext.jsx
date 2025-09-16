import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

const currencySymbol = "EGP"; 
const backendUrl = import.meta.env.VITE_BACKEND_URL;

export const AppContextProvider = (props) => {
  const [doctors, setDoctors] = useState([]);
  const [token,setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):false)
  const [userData, setUserData] = useState(null);
  

  const getDoctorsData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/doctor/list");
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const loadUserProfileData = async () => {
  try {
    const { data } = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })
    if (data.success) {
      setUserData(data.user)
    } else {
      toast.error(data.message)
    }
  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }
}

  useEffect(() => {
    getDoctorsData();
  }, []);

  useEffect(()=>{
    if(token){
      loadUserProfileData()
    } else {
      setUserData(null)
    }

  },[token])

  const value = {
    doctors,getDoctorsData,
    currencySymbol,
    token,setToken,
    backendUrl,userData
    ,setUserData,
    loadUserProfileData
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
