export const messageRecipientGroups = {
    POST_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups',
    PUT_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    PATCH_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    GET_MESSAGERECIPIENTGROUPS: '/api/message_recipient_groups',
    GET_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id',
    DELETE_MESSAGERECIPIENTGROUP: '/api/message_recipient_groups/:id'
};
export const messageRecipientGroupReceivers = {
    POST_MESSAGERECIPIENTGROUPRECEIVER: '/api/message_recipient_groups/:messageRecipientGroupId/receivers',
    PUT_MESSAGERECIPIENTGROUPRECEIVER: '/api/message_recipient_groups/:messageRecipientGroupId/receivers/:id',
    PATCH_MESSAGERECIPIENTGROUPRECEIVER: '/api/message_recipient_groups/:messageRecipientGroupId/receivers/:id',
    GET_MESSAGERECIPIENTGROUPRECEIVERS: '/api/message_recipient_groups/:messageRecipientGroupId/receivers',
    GET_MESSAGERECIPIENTGROUPRECEIVER: '/api/message_recipient_groups/:messageRecipientGroupId/receivers/:id',
    DELETE_MESSAGERECIPIENTGROUPRECEIVER: '/api/message_recipient_groups/:messageRecipientGroupId/receivers/:id'
};
export const messageTemplates = {
    POST_MESSAGETEMPLATE: '/api/message_templates',
    PUT_MESSAGETEMPLATE: '/api/message_templates/:id',
    PATCH_MESSAGETEMPLATE: '/api/message_templates/:id',
    GET_MESSAGETEMPLATES: '/api/message_templates',
    GET_MESSAGETEMPLATE: '/api/message_templates/:id',
    DELETE_MESSAGETEMPLATE: '/api/message_templates/:id'
};
export const messageTemplateAccessRoles = {
    POST_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles',
    PUT_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    PATCH_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    GET_MESSAGETEMPLATEACCESSROLES: '/api/message_templates/:messageTemplateId/access_roles',
    GET_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id',
    DELETE_MESSAGETEMPLATEACCESSROLE: '/api/message_templates/:messageTemplateId/access_roles/:id'
};
export const threads = {
    POST_THREAD: '/api/threads',
    PUT_THREAD: '/api/threads/:id',
    PATCH_THREAD: '/api/threads/:id',
    GET_THREADS: '/api/threads',
    GET_THREAD: '/api/threads/:id',
    DELETE_THREAD: '/api/threads/:id'
};
export const threadDrafts = {
    POST_THREADDRAFT: '/api/threads/:threadId/drafts',
    PUT_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    PATCH_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    GET_THREADDRAFTS: '/api/threads/:threadId/drafts',
    GET_THREADDRAFT: '/api/threads/:threadId/drafts/:id',
    DELETE_THREADDRAFT: '/api/threads/:threadId/drafts/:id'
};
export const threadDraftAttachments = {
    POST_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments',
    PUT_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    PATCH_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    GET_THREADDRAFTATTACHMENTS: '/api/thread_drafts/:threadDraftId/attachments',
    GET_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id',
    DELETE_THREADDRAFTATTACHMENT: '/api/thread_drafts/:threadDraftId/attachments/:id'
};
export const threadMessages = {
    POST_THREADMESSAGE: '/api/threads/:threadId/messages',
    PUT_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    PATCH_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    GET_THREADMESSAGES: '/api/threads/:threadId/messages',
    GET_THREADMESSAGE: '/api/threads/:threadId/messages/:id',
    DELETE_THREADMESSAGE: '/api/threads/:threadId/messages/:id'
};
export const threadMessageAttachments = {
    POST_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments',
    PUT_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    PATCH_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    GET_THREADMESSAGEATTACHMENTS: '/api/thread_messages/:threadMessageId/attachments',
    GET_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id',
    DELETE_THREADMESSAGEATTACHMENT: '/api/thread_messages/:threadMessageId/attachments/:id'
};
export const threadMessageReadStatuses = {
    POST_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses',
    PUT_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    PATCH_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    GET_THREADMESSAGEREADSTATUSES: '/api/thread_messages/:threadMessageId/read_statuses',
    GET_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id',
    DELETE_THREADMESSAGEREADSTATUS: '/api/thread_messages/:threadMessageId/read_statuses/:id'
};
export const threadMessageNotifications = {
    POST_THREADMESSAGENOTIFICATION: '/api/thread_message_notifications',
    PUT_THREADMESSAGENOTIFICATION: '/api/thread_message_notifications/:id',
    PATCH_THREADMESSAGENOTIFICATION: '/api/thread_message_notifications/:id',
    GET_THREADMESSAGENOTIFICATIONS: '/api/thread_message_notifications',
    GET_THREADMESSAGENOTIFICATION: '/api/thread_message_notifications/:id',
    DELETE_THREADMESSAGENOTIFICATION: '/api/thread_message_notifications/:id'
};
export const threadUsers = {
    POST_THREADUSER: '/api/threads/:threadId/users',
    PUT_THREADUSER: '/api/threads/:threadId/users/:id',
    PATCH_THREADUSER: '/api/threads/:threadId/users/:id',
    GET_THREADUSERS: '/api/threads/:threadId/users',
    GET_THREADUSER: '/api/threads/:threadId/users/:id',
    DELETE_THREADUSER: '/api/threads/:threadId/users/:id'
};
