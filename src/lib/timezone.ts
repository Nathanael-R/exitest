import dayjs, { type Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezonePlugin from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

export type ConvertTimeOptions = {
  hour: number;
  minute?: number;
  selectedDate: Date;
  sessionTimezone?: string;
  studentTimezone?: string;
};

export function convertTimeFromTeacherToStudentTimezone({
  hour,
  minute = 0,
  selectedDate,
  sessionTimezone,
  studentTimezone,
}: ConvertTimeOptions): string {
  const utcDateString = dayjs(selectedDate).utc().format("YYYY-MM-DD");

  const teacherZone = "UTC";
  let teacherDateTime: Dayjs;
  try {
    teacherDateTime = dayjs.tz(
      `${utcDateString} ${hour.toString().padStart(2, "0")}:${minute
        .toString()
        .padStart(2, "0")}`,
      "YYYY-MM-DD HH:mm",
      teacherZone
    );
  } catch (error) {
    console.warn("Failed to parse teacher timezone; falling back to UTC", {
      error,
      sessionTimezone,
    });
    teacherDateTime = dayjs.tz(
      `${utcDateString} ${hour.toString().padStart(2, "0")}:${minute
        .toString()
        .padStart(2, "0")}`,
      "YYYY-MM-DD HH:mm",
      "UTC"
    );
  }

  try {
    const studentZone = studentTimezone || dayjs.tz.guess();
    const studentDateTime = teacherDateTime.tz(studentZone);
    return studentDateTime.format("HH:mm");
  } catch (error) {
    console.warn(
      "Failed to convert time to student timezone; using teacher time",
      {
        error,
        studentTimezone,
      }
    );
    return teacherDateTime.format("HH:mm");
  }
}

export function convertDateFromTeacherToStudentTimezone({
  hour,
  minute = 0,
  selectedDate,
  studentTimezone,
}: ConvertTimeOptions): string {
  const utcDateString = dayjs(selectedDate).utc().format("YYYY-MM-DD");
  const teacherZone = "UTC";

  const teacherDateTime = dayjs.tz(
    `${utcDateString} ${hour.toString().padStart(2, "0")}:${minute
      .toString()
      .padStart(2, "0")}`,
    "YYYY-MM-DD HH:mm",
    teacherZone
  );

  try {
    const studentZone = studentTimezone || dayjs.tz.guess();
    const studentDateTime = teacherDateTime.tz(studentZone);
    return studentDateTime.format("YYYY-MM-DD");
  } catch (error) {
    console.warn(
      "Failed to convert date to student timezone; using teacher date",
      {
        error,
        studentTimezone,
      }
    );
    return teacherDateTime.format("YYYY-MM-DD");
  }
}
