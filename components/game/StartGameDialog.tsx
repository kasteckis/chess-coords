import React from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import ChipGroup from "@/components/ui/ChipGroup";
import {
  GameTypeEnum,
  StartGameFormValues,
  StartGameFormValuesDefault,
} from "@/lib/game";

interface Props {
  open: boolean;
  handleClose: () => void;
  handleStartGame: (values: StartGameFormValues) => void;
}

const colorOptions = [
  {
    value: GameTypeEnum.White,
    label: (
      <>
        <span className="swatch swatch-white" />
        White
      </>
    ),
  },
  {
    value: GameTypeEnum.Black,
    label: (
      <>
        <span className="swatch swatch-black" />
        Black
      </>
    ),
  },
];

const timeOptions = [
  { value: 30, label: "30 sec" },
  { value: 60, label: "1 min" },
  { value: 180, label: "3 min" },
];

const validationSchema = yup.object({
  gameType: yup
    .mixed<GameTypeEnum>()
    .oneOf(Object.values(GameTypeEnum))
    .required(),
  time: yup
    .number()
    .typeError("Time must be a number")
    .integer("Time must be a whole number")
    .min(5, "Time must be at least 5 seconds")
    .required("Time is required"),
});

const StartGameDialog = ({ open, handleClose, handleStartGame }: Props) => {
  const formik = useFormik({
    initialValues: StartGameFormValuesDefault,
    validationSchema: validationSchema,
    onSubmit: async (values: StartGameFormValues) => {
      handleStartGame(values);
    },
  });

  const timeError = formik.touched.time && formik.errors.time;

  return (
    <Modal open={open} title="Start Game" onClose={handleClose}>
      <form onSubmit={formik.handleSubmit}>
        <div className="modal-body">
          <ChipGroup
            label="You play as"
            options={colorOptions}
            value={formik.values.gameType}
            onChange={(value) => formik.setFieldValue("gameType", value)}
          />
          <ChipGroup
            label="Time"
            options={timeOptions}
            value={formik.values.time}
            onChange={(value) => formik.setFieldValue("time", value)}
          />
          <div className="field">
            <label className="field-label" htmlFor="time">
              Custom time in seconds
            </label>
            <input
              id="time"
              name="time"
              type="number"
              className={timeError ? "input input-error" : "input"}
              value={formik.values.time}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {timeError && <span className="field-error">{timeError}</span>}
          </div>
        </div>
        <div className="modal-actions">
          <Button type="submit" variant="primary" size="large" fullWidth>
            Start Game
          </Button>
          <Button fullWidth onClick={handleClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default StartGameDialog;
