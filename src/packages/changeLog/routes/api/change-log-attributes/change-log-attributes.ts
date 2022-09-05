import { changeLogAttributes } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const changeLogAttributesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/changeLogAttribute/ChangeLogAttributesController');
changeLogAttributesRouter.post(changeLogAttributes.POST_CHANGELOGATTRIBUTE, controller.createChangeLogAttribute);
changeLogAttributesRouter.put(changeLogAttributes.PUT_CHANGELOGATTRIBUTE, controller.updateChangeLogAttribute);
changeLogAttributesRouter.patch(changeLogAttributes.PATCH_CHANGELOGATTRIBUTE, controller.patchChangeLogAttribute);
changeLogAttributesRouter.get(changeLogAttributes.GET_CHANGELOGATTRIBUTES, controller.getChangeLogAttributes);
changeLogAttributesRouter.get(changeLogAttributes.GET_CHANGELOGATTRIBUTE, controller.getChangeLogAttribute);
changeLogAttributesRouter.delete(changeLogAttributes.DELETE_CHANGELOGATTRIBUTE, controller.deleteChangeLogAttribute);

export default changeLogAttributesRouter;
