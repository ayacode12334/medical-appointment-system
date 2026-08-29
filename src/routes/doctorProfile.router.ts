import { Router } from "express";

import {
  upsertDoctorProfile,
  getDoctors,
  removeDoctor,
} from "../controllers/doctorProfile.controller";

import { authGuard } from "../middlewares/auth.middleware";
import { roleGuard } from "../middlewares/role.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Doctors
 *   description: Doctor and doctor profile management
 */

/**
 * @swagger
 * /doctors:
 *   get:
 *     summary: Get all doctors
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Doctors retrieved successfully
 *       401:
 *         description: Authentication required
 */
router.get("/", authGuard, getDoctors);

/**
 * @swagger
 * /doctors/profile:
 *   put:
 *     summary: Create or update the logged-in doctor's profile
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - specialty
 *               - experience
 *               - clinicAddress
 *               - consultationFee
 *               - workingHours
 *             properties:
 *               specialty:
 *                 type: string
 *                 example: Cardiology
 *               experience:
 *                 type: number
 *                 example: 5
 *               clinicAddress:
 *                 type: string
 *                 example: Cairo Medical Center
 *               consultationFee:
 *                 type: number
 *                 example: 300
 *               workingHours:
 *                 type: string
 *                 example: "09:00-17:00"
 *               availabilityStatus:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Doctor profile updated successfully
 *       400:
 *         description: Required profile fields are missing
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only doctors can manage their profile
 */
router.put(
  "/profile",
  authGuard,
  roleGuard("Doctor"),
  upsertDoctorProfile
);

/**
 * @swagger
 * /doctors/{id}:
 *   delete:
 *     summary: Remove a doctor
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor user ID
 *         example: 6a8f06bd7c6eea8107a3607c
 *     responses:
 *       200:
 *         description: Doctor removed successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only admins can remove doctors
 *       404:
 *         description: Doctor not found
 */
router.delete(
  "/:id",
  authGuard,
  roleGuard("Admin"),
  removeDoctor
);

export default router;