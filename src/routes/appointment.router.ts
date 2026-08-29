import { Router } from "express";

import {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  cancelAppointment,
  updateAppointmentStatus,
} from "../controllers/appointment.controller";

import { authGuard } from "../middlewares/auth.middleware";
import { roleGuard } from "../middlewares/role.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Appointments
 *   description: Medical appointment management
 */

/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Book a medical appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - doctor
 *               - appointmentDate
 *               - timeSlot
 *             properties:
 *               doctor:
 *                 type: string
 *                 example: 6a8f06bd7c6eea8107a3607c
 *               appointmentDate:
 *                 type: string
 *                 format: date
 *                 example: 2026-09-10
 *               timeSlot:
 *                 type: string
 *                 example: "10:00"
 *               notes:
 *                 type: string
 *                 example: Follow-up consultation
 *     responses:
 *       201:
 *         description: Appointment created successfully
 *       400:
 *         description: Invalid appointment data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only patients can book appointments
 */
router.post(
  "/",
  authGuard,
  roleGuard("Patient"),
  createAppointment
);

/**
 * @swagger
 * /appointments/my:
 *   get:
 *     summary: Get patient's appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Patient appointments retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only patients can access this endpoint
 */
router.get(
  "/my",
  authGuard,
  roleGuard("Patient"),
  getMyAppointments
);

/**
 * @swagger
 * /appointments/doctor:
 *   get:
 *     summary: Get doctor's appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Doctor appointments retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only doctors can access this endpoint
 */
router.get(
  "/doctor",
  authGuard,
  roleGuard("Doctor"),
  getDoctorAppointments
);

/**
 * @swagger
 * /appointments/all:
 *   get:
 *     summary: Get all appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All appointments retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only admins can access this endpoint
 */
router.get(
  "/all",
  authGuard,
  roleGuard("Admin"),
  getAllAppointments
);

/**
 * @swagger
 * /appointments/{id}/cancel:
 *   patch:
 *     summary: Cancel an appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 68a123456789abcdef123456
 *     responses:
 *       200:
 *         description: Appointment cancelled successfully
 *       400:
 *         description: Appointment cannot be cancelled
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only patients can cancel appointments
 *       404:
 *         description: Appointment not found
 */
router.patch(
  "/:id/cancel",
  authGuard,
  roleGuard("Patient"),
  cancelAppointment
);

/**
 * @swagger
 * /appointments/{id}/status:
 *   patch:
 *     summary: Update appointment status
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 68a123456789abcdef123456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - Pending
 *                   - Confirmed
 *                   - Completed
 *                   - Cancelled
 *                 example: Confirmed
 *     responses:
 *       200:
 *         description: Appointment status updated successfully
 *       400:
 *         description: Invalid appointment status
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only doctors can update appointment status
 *       404:
 *         description: Appointment not found
 */
router.patch(
  "/:id/status",
  authGuard,
  roleGuard("Doctor"),
  updateAppointmentStatus
);

export default router;