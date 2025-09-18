/* import useAuthStore from '@/shared/store/authStore/useAuthStore' */
import axios, { AxiosInstance } from 'axios'
import BASE_URL from './api'
export const fetchApi: AxiosInstance = axios.create({
    baseURL: `${BASE_URL}`,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
})
export const fetchApiWithoutToken: AxiosInstance = axios.create({
    baseURL: `${BASE_URL}`,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
})
fetchApi.interceptors.request.use(
    (config) => {
        /* config.headers['Authorization'] = `Bearer ${"eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJsX3RfWXBkV0sxVkQ3ODlSUkJOYjVJV0d6VGViSFp5V0VWX1RzRzEwb01vIn0.eyJleHAiOjE3NTEzOTQ5MzIsImlhdCI6MTc1MTM1ODkzMiwianRpIjoiMDUwM2FmMzctNGRmMi00MGZhLTlhNTgtMTE5NDBhYzg0MTE3IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL3JlYWxtcy90YXptaW53YXNoIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6IjRkYTMwMWI2LTIzYmMtNDBkYS05ODdmLTRjMDA3ZmFkZTYzOCIsInR5cCI6IkJlYXJlciIsImF6cCI6InRhem1pbndhc2giLCJzZXNzaW9uX3N0YXRlIjoiZmI0NWYyNjktMTc2Ny00YjYyLTliNTctNDA2NzNlZTMyZDJhIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLXRhem1pbndhc2giLCJvZmZsaW5lX2FjY2VzcyIsImFkbWluIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJ0YXptaW53YXNoIjp7InJvbGVzIjpbImNsaWVudF9hZG1pbiJdfSwiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJwcm9maWxlIGVtYWlsIiwic2lkIjoiZmI0NWYyNjktMTc2Ny00YjYyLTliNTctNDA2NzNlZTMyZDJhIiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJuYW1lIjoiSGFkaSBUZWltb29yaSIsInByZWZlcnJlZF91c2VybmFtZSI6ImFkbWluMSIsImdpdmVuX25hbWUiOiJIYWRpIiwiZmFtaWx5X25hbWUiOiJUZWltb29yaSIsImVtYWlsIjoidGVpbW9vcmkuaGFAZ21haWwuY29tIn0.HqF1DcibQ2mGQIkrBENBSugbtQoFxg0JRJ_SrH-MgD4s0ISE1nWOHSzzDxp95YiYJqlddI8W3UdwMU6NiErFFjg4U243ceb5ibqlX4GO3lyMQc08fWEnoouYpnfguZeqTd1wcAlRYT2XCNLDhjeyadiCyG6AUuDGX3ljLxvbOmRxlHCPSMF_qnJWpqRbb1oBzXhE_PdIaRVoHdp14qZlKwu_ZMaDJsfsfgJ3g71lc-DXcI4LdI7ecCYlH-LOcbX5xCpojMkQqCAlk6DalAVgqnczLD3qU_EooGJok4KW_3z_Tla5Z50dGprg2TKjF_S7WGC2uQsWerA9UaasDSvPDg"}` */
        /*  const accessToken = useAuthStore.getState().accessToken
         const refreshToken = useAuthStore.getState().refreshToken */
        /*   const tokensData = { accessToken, refreshToken } */
        /* if (tokensData.accessToken) {
            config.headers['Authorization'] = `Bearer ${tokensData.accessToken}`
        } */
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
)
fetchApi.interceptors.response.use(
    (response) => {
        return Promise.resolve(response.data)
    },
    async (error) => {
        const originalRequest = error.config
        if (
            error.response.status === 401 &&
            !originalRequest._retry &&
            error.request.responseURL.search('auth/login/') === -1
        ) {
            originalRequest._retry = true
            try {

                return fetchApi(originalRequest)
            } catch (refreshError) {
                return Promise.reject(refreshError)
            }
        }

        if (error.response.data) {
            return Promise.reject(error.response.data)
        }

        return Promise.reject(error)
    },
)
fetchApiWithoutToken.interceptors.request.use(
    (config) => {
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
)
fetchApiWithoutToken.interceptors.response.use(
    (response) => {
        return Promise.resolve(response.data)
    },
    async (error) => {
        const originalRequest = error.config
        if (error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true
            try {
                return fetchApiWithoutToken(originalRequest)
            } catch (refreshError) {
                return Promise.reject(refreshError)
            }
        }

        if (error.response.data) {
            return Promise.reject(error.response.data)
        }

        return Promise.reject(error)
    },
)
