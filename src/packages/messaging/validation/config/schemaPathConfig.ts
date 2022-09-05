import { messageRecipientGroups } from '../../routes/urls';
import { messageRecipientGroupReceivers } from '../../routes/urls';
import { messageTemplates } from '../../routes/urls';
import { messageTemplateAccessRoles } from '../../routes/urls';
import { threads } from '../../routes/urls';
import { threadDrafts } from '../../routes/urls';
import { threadDraftAttachments } from '../../routes/urls';
import { threadMessages } from '../../routes/urls';
import { threadMessageAttachments } from '../../routes/urls';
import { threadMessageReadStatuses } from '../../routes/urls';
import { threadMessageNotifications } from '../../routes/urls';
import { threadUsers } from '../../routes/urls';
//import-urls

import { postMessageRecipientGroupValidator } from '../schemas/messageRecipientGroup/postMessageRecipientGroup';
import { putMessageRecipientGroupValidator } from '../schemas/messageRecipientGroup/putMessageRecipientGroup';
import { patchMessageRecipientGroupValidator } from '../schemas/messageRecipientGroup/patchMessageRecipientGroup';
import { postMessageRecipientGroupReceiverValidator } from '../schemas/messageRecipientGroupReceiver/postMessageRecipientGroupReceiver';
import { putMessageRecipientGroupReceiverValidator } from '../schemas/messageRecipientGroupReceiver/putMessageRecipientGroupReceiver';
import { patchMessageRecipientGroupReceiverValidator } from '../schemas/messageRecipientGroupReceiver/patchMessageRecipientGroupReceiver';
import { postMessageTemplateValidator } from '../schemas/messageTemplate/postMessageTemplate';
import { putMessageTemplateValidator } from '../schemas/messageTemplate/putMessageTemplate';
import { patchMessageTemplateValidator } from '../schemas/messageTemplate/patchMessageTemplate';
import { postMessageTemplateAccessRoleValidator } from '../schemas/messageTemplateAccessRole/postMessageTemplateAccessRole';
import { putMessageTemplateAccessRoleValidator } from '../schemas/messageTemplateAccessRole/putMessageTemplateAccessRole';
import { patchMessageTemplateAccessRoleValidator } from '../schemas/messageTemplateAccessRole/patchMessageTemplateAccessRole';
import { postThreadValidator } from '../schemas/thread/postThread';
import { putThreadValidator } from '../schemas/thread/putThread';
import { patchThreadValidator } from '../schemas/thread/patchThread';
import { postThreadDraftValidator } from '../schemas/threadDraft/postThreadDraft';
import { putThreadDraftValidator } from '../schemas/threadDraft/putThreadDraft';
import { patchThreadDraftValidator } from '../schemas/threadDraft/patchThreadDraft';
import { postThreadDraftAttachmentValidator } from '../schemas/threadDraftAttachment/postThreadDraftAttachment';
import { putThreadDraftAttachmentValidator } from '../schemas/threadDraftAttachment/putThreadDraftAttachment';
import { patchThreadDraftAttachmentValidator } from '../schemas/threadDraftAttachment/patchThreadDraftAttachment';
import { postThreadMessageValidator } from '../schemas/threadMessage/postThreadMessage';
import { putThreadMessageValidator } from '../schemas/threadMessage/putThreadMessage';
import { patchThreadMessageValidator } from '../schemas/threadMessage/patchThreadMessage';
import { postThreadMessageAttachmentValidator } from '../schemas/threadMessageAttachment/postThreadMessageAttachment';
import { putThreadMessageAttachmentValidator } from '../schemas/threadMessageAttachment/putThreadMessageAttachment';
import { patchThreadMessageAttachmentValidator } from '../schemas/threadMessageAttachment/patchThreadMessageAttachment';
import { postThreadMessageReadStatusValidator } from '../schemas/threadMessageReadStatus/postThreadMessageReadStatus';
import { putThreadMessageReadStatusValidator } from '../schemas/threadMessageReadStatus/putThreadMessageReadStatus';
import { patchThreadMessageReadStatusValidator } from '../schemas/threadMessageReadStatus/patchThreadMessageReadStatus';
import { postThreadMessageNotificationValidator } from '../schemas/threadMessageNotification/postThreadMessageNotification';
import { putThreadMessageNotificationValidator } from '../schemas/threadMessageNotification/putThreadMessageNotification';
import { patchThreadMessageNotificationValidator } from '../schemas/threadMessageNotification/patchThreadMessageNotification';
import { postThreadUserValidator } from '../schemas/threadUser/postThreadUser';
import { putThreadUserValidator } from '../schemas/threadUser/putThreadUser';
import { patchThreadUserValidator } from '../schemas/threadUser/patchThreadUser';
//import-schema

export const schemaConfig = {
    [`POST_${messageRecipientGroups.POST_MESSAGERECIPIENTGROUP}`]: postMessageRecipientGroupValidator,
    [`PUT_${messageRecipientGroups.PUT_MESSAGERECIPIENTGROUP}`]: putMessageRecipientGroupValidator,
    [`PATCH_${messageRecipientGroups.PATCH_MESSAGERECIPIENTGROUP}`]: patchMessageRecipientGroupValidator,
    [`POST_${messageRecipientGroupReceivers.POST_MESSAGERECIPIENTGROUPRECEIVER}`]:
        postMessageRecipientGroupReceiverValidator,
    [`PUT_${messageRecipientGroupReceivers.PUT_MESSAGERECIPIENTGROUPRECEIVER}`]:
        putMessageRecipientGroupReceiverValidator,
    [`PATCH_${messageRecipientGroupReceivers.PATCH_MESSAGERECIPIENTGROUPRECEIVER}`]:
        patchMessageRecipientGroupReceiverValidator,
    [`POST_${messageTemplates.POST_MESSAGETEMPLATE}`]: postMessageTemplateValidator,
    [`PUT_${messageTemplates.PUT_MESSAGETEMPLATE}`]: putMessageTemplateValidator,
    [`PATCH_${messageTemplates.PATCH_MESSAGETEMPLATE}`]: patchMessageTemplateValidator,
    [`POST_${messageTemplateAccessRoles.POST_MESSAGETEMPLATEACCESSROLE}`]: postMessageTemplateAccessRoleValidator,
    [`PUT_${messageTemplateAccessRoles.PUT_MESSAGETEMPLATEACCESSROLE}`]: putMessageTemplateAccessRoleValidator,
    [`PATCH_${messageTemplateAccessRoles.PATCH_MESSAGETEMPLATEACCESSROLE}`]: patchMessageTemplateAccessRoleValidator,
    [`POST_${threads.POST_THREAD}`]: postThreadValidator,
    [`PUT_${threads.PUT_THREAD}`]: putThreadValidator,
    [`PATCH_${threads.PATCH_THREAD}`]: patchThreadValidator,
    [`POST_${threadDrafts.POST_THREADDRAFT}`]: postThreadDraftValidator,
    [`PUT_${threadDrafts.PUT_THREADDRAFT}`]: putThreadDraftValidator,
    [`PATCH_${threadDrafts.PATCH_THREADDRAFT}`]: patchThreadDraftValidator,
    [`POST_${threadDraftAttachments.POST_THREADDRAFTATTACHMENT}`]: postThreadDraftAttachmentValidator,
    [`PUT_${threadDraftAttachments.PUT_THREADDRAFTATTACHMENT}`]: putThreadDraftAttachmentValidator,
    [`PATCH_${threadDraftAttachments.PATCH_THREADDRAFTATTACHMENT}`]: patchThreadDraftAttachmentValidator,
    [`POST_${threadMessages.POST_THREADMESSAGE}`]: postThreadMessageValidator,
    [`PUT_${threadMessages.PUT_THREADMESSAGE}`]: putThreadMessageValidator,
    [`PATCH_${threadMessages.PATCH_THREADMESSAGE}`]: patchThreadMessageValidator,
    [`POST_${threadMessageAttachments.POST_THREADMESSAGEATTACHMENT}`]: postThreadMessageAttachmentValidator,
    [`PUT_${threadMessageAttachments.PUT_THREADMESSAGEATTACHMENT}`]: putThreadMessageAttachmentValidator,
    [`PATCH_${threadMessageAttachments.PATCH_THREADMESSAGEATTACHMENT}`]: patchThreadMessageAttachmentValidator,
    [`POST_${threadMessageReadStatuses.POST_THREADMESSAGEREADSTATUS}`]: postThreadMessageReadStatusValidator,
    [`PUT_${threadMessageReadStatuses.PUT_THREADMESSAGEREADSTATUS}`]: putThreadMessageReadStatusValidator,
    [`PATCH_${threadMessageReadStatuses.PATCH_THREADMESSAGEREADSTATUS}`]: patchThreadMessageReadStatusValidator,
    [`POST_${threadMessageNotifications.POST_THREADMESSAGENOTIFICATION}`]: postThreadMessageNotificationValidator,
    [`PUT_${threadMessageNotifications.PUT_THREADMESSAGENOTIFICATION}`]: putThreadMessageNotificationValidator,
    [`PATCH_${threadMessageNotifications.PATCH_THREADMESSAGENOTIFICATION}`]: patchThreadMessageNotificationValidator,
    [`POST_${threadUsers.POST_THREADUSER}`]: postThreadUserValidator,
    [`PUT_${threadUsers.PUT_THREADUSER}`]: putThreadUserValidator,
    [`PATCH_${threadUsers.PATCH_THREADUSER}`]: patchThreadUserValidator
    //import-path-configuration
};
