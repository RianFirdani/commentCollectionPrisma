export const getApi = async (resource, query) => {
  const uri = query
    ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/${resource}?${query}`
    : `${process.env.NEXT_PUBLIC_API_BASE_URL}/${resource}`;
  const response = await fetch(uri, { cache: "no-cache" });
  const api = await response.json();
  return api;
};

export const getRecommendation = async (resource, objectProperty)=>{
  const api = await getApi(resource)
  const response = api.data.flatMap(anime => anime[objectProperty])
  return response
}

export const randomizeData = (data,gap)=>{
  const first = (Math.random() * (data.length - gap) + 1)
  const last = first + gap
  const response = {
    data: data.slice(first,last)
  }
  return response
}