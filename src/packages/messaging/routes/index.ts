import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import messageRecipientGroupsRouter from './api/message-recipient-groups/message-recipient-groups';
import messageRecipientGroupReceiversRouter from './api/message-recipient-group-receivers/message-recipient-group-receivers';
import messageTemplatesRouter from './api/message-templates/message-templates';
import messageTemplateAccessRolesRouter from './api/message-template-access-roles/message-template-access-roles';
import threadsRouter from './api/threads/threads';
import threadDraftsRouter from './api/thread-drafts/thread-drafts';
import threadDraftAttachmentsRouter from './api/thread-draft-attachments/thread-draft-attachments';
import threadMessagesRouter from './api/thread-messages/thread-messages';
import threadMessageAttachmentsRouter from './api/thread-message-attachments/thread-message-attachments';
import threadMessageReadStatusesRouter from './api/thread-message-read-statuses/thread-message-read-statuses';
import threadMessageNotificationsRouter from './api/thread-message-notifications/thread-message-notifications';
import threadUsersRouter from './api/thread-users/thread-users';
// add new route

nodeServer.use(messageRecipientGroupsRouter);
nodeServer.use(messageRecipientGroupReceiversRouter);
nodeServer.use(messageTemplatesRouter);
nodeServer.use(messageTemplateAccessRolesRouter);
nodeServer.use(threadsRouter);
nodeServer.use(threadDraftsRouter);
nodeServer.use(threadDraftAttachmentsRouter);
nodeServer.use(threadMessagesRouter);
nodeServer.use(threadMessageAttachmentsRouter);
nodeServer.use(threadMessageReadStatusesRouter);
nodeServer.use(threadMessageNotificationsRouter);
nodeServer.use(threadUsersRouter);
// use new route
