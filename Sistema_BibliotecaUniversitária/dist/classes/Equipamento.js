"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Item_1 = __importDefault(require("./Item"));
class Equipamento extends Item_1.default {
    informarPrazo() {
        return 1;
    }
}
exports.default = Equipamento;
