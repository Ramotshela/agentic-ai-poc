"use strict";
const express = require("express");
const router = express.Router();
const formConfig = require("../config/form-config");
const aiService = require("../services/ai.service");
router.post("/", async (req, res) => {
    const { message, context } = req.body;
    const activeForm = context?.activeForm;
    const disabledReasons = context?.disabledReasons || [];
    if (!formConfig[activeForm]) {
        return res.status(400).json({
            clarification: "I am not sure which form you are filling.",
        });
    }
    const allowedFields = formConfig[activeForm].allowedFields;
    try {
        const aiResult = await aiService.processMessage({
            message,
            activeForm,
            allowedFields,
            disabledReasons,
        });
        // HARD VALIDATION (never trust AI)
        const safeFields = {};
        if (aiResult.fields) {
            for (const [key, value] of Object.entries(aiResult.fields)) {
                if (allowedFields.includes(key)) {
                    safeFields[key] = value;
                }
            }
        }
        res.json({
            formKey: activeForm,
            fields: Object.keys(safeFields).length ? safeFields : undefined,
            clarification: aiResult.clarification,
            navigation: aiResult.navigation,
        });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({
            clarification: "Something went wrong. Please try again.",
        });
    }
});
module.exports = router;
