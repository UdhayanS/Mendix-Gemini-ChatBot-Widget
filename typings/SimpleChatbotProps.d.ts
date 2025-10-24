/**
 * This file was generated from SimpleChatbot.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { ActionValue, EditableValue } from "mendix";
import { Big } from "big.js";

export type BootstrapStyleEnum = "default" | "primary" | "success" | "info" | "inverse" | "warning" | "danger";

export type SimplechatbotTypeEnum = "badge" | "label";

export interface SimpleChatbotContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    valueAttribute?: EditableValue<string | Big>;
    apiKey: string;
    simplechatbotValue: string;
    bootstrapStyle: BootstrapStyleEnum;
    simplechatbotType: SimplechatbotTypeEnum;
    onClickAction?: ActionValue;
}

export interface SimpleChatbotPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    valueAttribute: string;
    apiKey: string;
    simplechatbotValue: string;
    bootstrapStyle: BootstrapStyleEnum;
    simplechatbotType: SimplechatbotTypeEnum;
    onClickAction: {} | null;
}
