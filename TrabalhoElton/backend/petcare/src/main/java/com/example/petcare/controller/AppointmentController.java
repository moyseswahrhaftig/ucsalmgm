package com.example.petcare.controller;

import com.example.petcare.model.Appointment;
import com.example.petcare.model.Pet;
import com.example.petcare.repository.PetRepository;
import com.example.petcare.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    @Autowired
    private AppointmentService appointmentService;
    @Autowired
    private PetRepository petRepository;

    @PostMapping
    public Appointment createAppointment(@RequestBody Appointment appointment, @RequestParam Long petId) {
        Pet pet = petRepository.findById(petId).orElseThrow(() -> new RuntimeException("Pet not found"));
        appointment.setPet(pet);
        return appointmentService.save(appointment);
    }
}