import axios from "axios";
export async function getDataFromServer(){
    const response = await axios.get("http://localhost:3000/data")
    return response.data
}