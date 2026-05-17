import { getReadmeHtml } from "../services/infoService.js";

export function showInfo(req, res, next) {
  try {
    res.json({
      html: getReadmeHtml(),
    });
  } catch (error) {
    next(error);
  }
}
