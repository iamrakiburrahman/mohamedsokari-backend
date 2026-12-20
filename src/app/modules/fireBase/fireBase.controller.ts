import { StatusCodes } from 'http-status-codes';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { GA4Service } from './fireBase.service';

const trackEvent = catchAsync(async (req, res) => {
     const { clientId, eventName, eventParams } = req.body;
     const result = await GA4Service.sendEvent(clientId, eventName, eventParams);
     sendResponse(res, {
          success: true,
          statusCode: StatusCodes.OK,
          message: 'Event tracked successfully',
          data: result,
     });
});

export const GA4Controller = {
     trackEvent,
};
