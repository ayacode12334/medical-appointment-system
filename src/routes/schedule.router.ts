import { Router } from "express";

import {
  createSchedule,
  getSchedules,
  updateSchedule,
  deleteSchedule,
} from "../controllers/schedule.controller";

import { authGuard } from "../middlewares/auth.middleware";
import { roleGuard } from "../middlewares/role.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Schedules
 *   description: Doctor schedule management
 */

/**
 * @swagger
 * /schedules:
 *   post:
 *     summary: Create a doctor schedule
 *     tags: [Schedules]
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
 *               - day
 *               - availableTimeSlots
 *             properties:
 *               doctor:
 *                 type: string
 *                 example: 6a8f06bd7c6eea8107a3607c
 *               day:
 *                 type: string
 *                 enum:
 *                   - Saturday
 *                   - Sunday
 *                   - Monday
 *                   - Tuesday
 *                   - Wednesday
 *                   - Thursday
 *                   - Friday
 *                 example: Sunday
 *               availableTimeSlots:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["09:00", "10:00", "11:00"]
 *               availability:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Schedule created successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only doctors can manage schedules
 */
router.post(
  "/",
  authGuard,
  roleGuard("Doctor"),
  createSchedule
);

/**
 * @swagger
 * /schedules:
 *   get:
 *     summary: Get all schedules
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Schedules retrieved successfully
 *       401:
 *         description: Authentication required
 */
router.get("/", authGuard, getSchedules);

/**
 * @swagger
 * /schedules/{id}:
 *   put:
 *     summary: Update a doctor schedule
 *     tags: [Schedules]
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
 *             properties:
 *               day:
 *                 type: string
 *                 enum:
 *                   - Saturday
 *                   - Sunday
 *                   - Monday
 *                   - Tuesday
 *                   - Wednesday
 *                   - Thursday
 *                   - Friday
 *               availableTimeSlots:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["10:00", "11:00", "12:00"]
 *               availability:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Schedule updated successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Schedule not found
 */
router.put(
  "/:id",
  authGuard,
  roleGuard("Doctor"),
  updateSchedule
);

/**
 * @swagger
 * /schedules/{id}:
 *   delete:
 *     summary: Delete a doctor schedule
 *     tags: [Schedules]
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
 *         description: Schedule deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Schedule not found
 */
router.delete(
  "/:id",
  authGuard,
  roleGuard("Doctor"),
  deleteSchedule
);

export default router;