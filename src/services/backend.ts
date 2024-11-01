import { CollctionDataType, ItemDataType, MasterDataType } from "../types";
import { BACKEND_URL } from "../config";

class BackendService {
	private headers: Record<string, string> = {}

	private static instance: BackendService

	constructor(headers: Record<string, string>) {
		this.headers = headers
	}

    private setAccessToken(accessToken: string) {
		this.headers.Authorization = `${accessToken}`
	}

    static getInstance(): BackendService {
		if (!BackendService.instance) {
			BackendService.instance = new BackendService({})
			const bearerToken = localStorage.getItem('bearerToken')
			if (bearerToken) {
				BackendService.instance.setAccessToken(bearerToken)
			}
		}
		return BackendService.instance
	}

    private async get(path: string): Promise<any> {
        return new Promise(async (resolve, reject) => {
            try {
                const endpoint = `${BACKEND_URL}${path}`
    
                const res = await fetch(endpoint, {
                    method: 'GET',
                    credentials: 'include',
                    mode: 'cors',
                })
                const json: any = await res.json()
                resolve(json)
            } catch (e: any) {
                console.log(Error(e));
                reject(e)
            }
        })
	}

	private async post<T>(path: string, body: T, method?: 'POST' | 'PUT' | 'PATCH') {
		try {
			const endpoint = `${BACKEND_URL}${path}`

			const response = await fetch(endpoint, {
				method,
				mode: "cors",
				credentials: 'include',
				body: JSON.stringify(body),
				headers: new Headers({
					"Accept":"application/json", 
					"Content-Type" : "application/json"
				}),
			})


			if (!response.ok) {
				const json = await response.json()
				throw new Error(json?.error)
			}

			return await response.json()
		} catch (e: any) {
			throw new Error(e)
		}
	}

    public async getItemData (address: string): Promise<ItemDataType> {
        return (await this.get(`item/${address}`))?.data;
    }

    public async getCollectionData (address: string): Promise<CollctionDataType> {
        return (await this.get(`collection/${address}`))?.data;
    }

    public async getMasterData (address: string): Promise<MasterDataType> {
        return (await this.get(`master/${address}`))?.data;
    }
}

export const backend = BackendService.getInstance()
