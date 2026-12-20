import axios from 'axios';
import config from '../../../config';
interface EventParams {
     [key: string]: string | number | boolean | undefined;
}

const sendEvent = async (clientId: string, eventName: string, eventParams: EventParams = {}) => {
     const url = `https://www.google-analytics.com/mp/collect?measurement_id=${config.fireBase.measurementId}&api_secret=${config.fireBase.ga4api_secret}`;

     const payload = {
          client_id: clientId,
          events: [
               {
                    name: eventName,
                    params: eventParams,
               },
          ],
     };

     try {
          await axios.post(url, payload);
          return { success: true };
     } catch (error: any) {
          console.error(
               'GA4 Event send error:',
               error.response ? error.response.data : error.message,
          );
          return { success: false, error: error.message };
     }
};

export const GA4Service = {
     sendEvent,
};
