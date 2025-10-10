import { NavigationRequest, NavigationResponse } from "../models/index.js";

export const processNavigationRequest = async(useId,inputCommand,inputType)=>{
    const request = await saveNavigationRequest(useId,inputCommand,inputType);

    const{origin,destination} = extractRouteFromCommand(inputCommand);

    const mockResponse = {
        directions: `Take bus from ${origin} to ${destination}`,
        estimatedFare: "$2.50",
        nearybyBusStops: ["Mongoro Stop ", "Onipan Stop ", "Cement Stop "],
        travelTime: "15 mins"
    };

    const response = await saveNavigationResponse(request._id,mockResponse);
    return{
        messaage: "Navigation processed successfully",
        data: response
    };
};

export const saveNavigationRequest = async(userId,inputCommand,inputType)=>{
    const newRequest = new NavigationRequest({
        UserId: userId,
        inputType,
        inputCommand
    });

    await newRequest.save();
    return newRequest;
};


export const saveNavigationResponse = async(requestId,responseData)=>{
    const newResponse = new NavigationResponse({
        requestId,
        directions,
        estimatedFare,
        nearybyBusStops,
        travelTime
    })
    await newResponse.save();
    return newResponse;
};


export const extractRouteFromCommand = (inputCommand)=>{
  const match = inputCommand.match(/from\s+([\w\s]+)\s+to\s+([\w\s]+)/i);
    if (match) {
        const origin = match[1].trim();
        const destination = match[2].trim();
    };
};


export const estimateFare = (origin,destination)=>{
    if(origin == 'Unknown' || destination == 'Unknown')return 0;
    return Math.floor(Math.random() * (800 - 200 + 1)) + 200;
};



export const getNearbyBusStops = (origin, destination) => {
  if (origin === 'Unknown') return ['No stops found'];
  return [`${origin} Bus Stop`, `${destination} Terminal`];
};



export const getEstimatedTime = (origin, destination) => {
  if (origin === 'Unknown') return 'N/A';
  const randomMinutes = Math.floor(Math.random() * 40) + 10;
  return `${randomMinutes} minutes`;
};




export const getUserNavigationHistory = async (userId) => {
  const history = await NavigationRequest.find({ userId })
    .sort({ createdAt: -1 })
    .limit(10);
  return history;
};