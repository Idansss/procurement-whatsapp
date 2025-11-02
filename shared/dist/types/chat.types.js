"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessagePriority = exports.MessageType = exports.ChannelType = void 0;
var ChannelType;
(function (ChannelType) {
    ChannelType["TEAM"] = "TEAM";
    ChannelType["VENDOR"] = "VENDOR";
    ChannelType["PROJECT"] = "PROJECT";
    ChannelType["DIRECT"] = "DIRECT";
})(ChannelType || (exports.ChannelType = ChannelType = {}));
var MessageType;
(function (MessageType) {
    MessageType["TEXT"] = "TEXT";
    MessageType["FILE"] = "FILE";
    MessageType["SYSTEM"] = "SYSTEM";
    MessageType["APPROVAL_REQUEST"] = "APPROVAL_REQUEST";
    MessageType["APPROVAL_RESPONSE"] = "APPROVAL_RESPONSE";
})(MessageType || (exports.MessageType = MessageType = {}));
var MessagePriority;
(function (MessagePriority) {
    MessagePriority["LOW"] = "LOW";
    MessagePriority["NORMAL"] = "NORMAL";
    MessagePriority["HIGH"] = "HIGH";
    MessagePriority["URGENT"] = "URGENT";
})(MessagePriority || (exports.MessagePriority = MessagePriority = {}));
//# sourceMappingURL=chat.types.js.map