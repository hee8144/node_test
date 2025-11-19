const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  let best = req.query.best;
  console.log(best);

  try {
    let sql = "select b.*,userName from tbl_board b inner join tbl_user u on b.userId = u.userId ";
    if (best == "1") {
      sql += "WHERE CNT >= 20";
    }
    let [list] = await db.query(sql);
    res.json({
      result: "success",
      list: list,
    });
  } catch (error) {
    console.log(error);
  }
});

router.get("/:boardNo", async (req, res) => {
  let { boardNo } = req.params;
  try {
    let sql = "select b.*,userName from tbl_board b inner join tbl_user u on b.userId = u.userId where boardNo = ?";
    let [list] = await db.query(sql, [boardNo]);
    res.json({
      result: "success",
      info: list[0],
    });
  } catch (error) {
    console.log("에러 발생!");
  }
});

//cnt
router.put("/cnt/:boardNo", async (req, res) => {
  let { boardNo } = req.params;
  try {
    let sql = "UPDATE TBL_BOARD SET CNT = CNT+1 WHERE BOARDNO = ?";
    let result = await db.query(sql, [boardNo]);
    res.json({
      result: "success",
    });
  } catch (error) {
    console.log("에러 발생!");
  }
});

router.delete("/:boardNo", async (req, res) => {
  let { boardNo } = req.params;

  try {
    let sql = "DELETE FROM TBL_BOARD WHERE BOARDNO = ?";
    let result = await db.query(sql, [boardNo]);
    res.json({
      result: "success",
    });
  } catch (error) {
    console.log("에러 발생!");
  }
});

router.post("/", async (req, res) => {
  let { title, contents } = req.body;
  try {
    let sql =
      "INSERT INTO TBL_BOARD(TITLE,CONTENTS,USERID,CNT,CDATETIME,UDATETIME) VALUES(? ,? , 'user001','0',NOW(),NOW())";
    let result = await db.query(sql, [title, contents]);
    res.json({
      result: "success",
    });
  } catch (error) {
    console.log("에러 발생!");
  }
});

router.put("/:boardNo", async (req, res) => {
  let { boardNo } = req.params;
  let { title, contents } = req.body;
  try {
    let sql = "UPDATE TBL_BOARD SET TITLE= ? , CONTENTS=? , UDATETIME = NOW() WHERE BOARDNO = ?";
    let result = await db.query(sql, [title, contents, boardNo]);
    res.json({
      result: "success",
    });
  } catch (error) {
    console.log("에러 발생!");
  }
});

module.exports = router;
