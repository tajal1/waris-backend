import { changeLogDetails } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const changeLogDetailsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/changeLogDetail/ChangeLogDetailsController');
changeLogDetailsRouter.post(changeLogDetails.POST_CHANGELOGDETAIL, controller.createChangeLogDetail);
changeLogDetailsRouter.put(changeLogDetails.PUT_CHANGELOGDETAIL, controller.updateChangeLogDetail);
changeLogDetailsRouter.patch(changeLogDetails.PATCH_CHANGELOGDETAIL, controller.patchChangeLogDetail);
changeLogDetailsRouter.get(changeLogDetails.GET_CHANGELOGDETAILS, controller.getChangeLogDetails);
changeLogDetailsRouter.get(changeLogDetails.GET_CHANGELOGDETAIL, controller.getChangeLogDetail);
changeLogDetailsRouter.delete(changeLogDetails.DELETE_CHANGELOGDETAIL, controller.deleteChangeLogDetail);

export default changeLogDetailsRouter;
