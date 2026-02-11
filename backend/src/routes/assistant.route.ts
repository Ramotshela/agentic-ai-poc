const express = require("express");
const router = express.Router();

const formConfig = require("../config/form-config");
const aiService = require("../services/ai.service");

router.post("/", async (req:any, res:any) => {
  const { message, context } = req.body;

  const activeForm = context?.activeForm;console.log('Received message:', formConfig[activeForm]);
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
    const safeFields = {} as any;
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
      explanition: aiResult.explanation,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      clarification: "Something went wrong. Please try again.",
    });
  }
});

module.exports = router;
