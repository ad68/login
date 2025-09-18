import { useAxiosWithToken } from '@/hooks';
import { useEffect, useState } from 'react'
import { TableFetchResponse, UseCustomTable } from '../customTable.types';
import { objectToQueryString } from '@/utils';
import BASE_URL from '@/config/api';
const useCustomTable = ({ api, reload, queries, pageSize }: UseCustomTable) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<TableFetchResponse>();
    const [total, setTotal] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState(1);
    const getList = (myCurrentPage: number = 1) => {
        setLoading(true);
        useAxiosWithToken
            .get(BASE_URL + api + `?pageNumber=${myCurrentPage - 1}&pageSize=${pageSize ? pageSize : 10}${queries ? "&" + objectToQueryString(queries) : ""}`)
            .then((res) => {
                if (myCurrentPage === 1) {
                    setCurrentPage(1);
                }
                if (res.data.elements === null && myCurrentPage > 1) {
                    setCurrentPage(1);
                }
                setLoading(false);
                setData(res?.data);
                setTotal(res.data?.totalElements);
            })
            .catch((error) => {
                console.log(error)
                setLoading(false);
            });
    };
    useEffect(() => {
        getList(currentPage);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage, reload, queries]);
    return {
        loading, total, data, getList, currentPage, setCurrentPage
    }
}
export default useCustomTable