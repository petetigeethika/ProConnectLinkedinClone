import axios from "axios";
export const baseURL ="https://proconnectlinkedinclone-pvlj.onrender.com"

const clientServer = axios.create({
    baseURL: baseURL
});

export default clientServer;