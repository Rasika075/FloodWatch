
package com.floodwatch.backend.service;

import com.floodwatch.backend.entity.Incident;
import com.floodwatch.backend.repository.IncidentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncidentService {

    private final IncidentRepository incidentRepository;

    public IncidentService(IncidentRepository incidentRepository) {
        this.incidentRepository = incidentRepository;
    }

    public Incident createIncident(Incident incident) {
        return incidentRepository.save(incident);
    }

    public List<Incident> getAllIncidents() {
        return incidentRepository.findAll();
    }
    public Incident getIncidentById(Long id) {
        return incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));
    }

    public Incident updateIncident(Long id, Incident updatedIncident) {

        Incident existingIncident = incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));

        existingIncident.setTitle(updatedIncident.getTitle());
        existingIncident.setDescription(updatedIncident.getDescription());
        existingIncident.setLatitude(updatedIncident.getLatitude());
        existingIncident.setLongitude(updatedIncident.getLongitude());
        existingIncident.setSeverity(updatedIncident.getSeverity());
        existingIncident.setRoadStatus(updatedIncident.getRoadStatus());

        return incidentRepository.save(existingIncident);
    }
    public void deleteIncident(Long id) {

        Incident existingIncident = incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));

        incidentRepository.delete(existingIncident);
    }
}
