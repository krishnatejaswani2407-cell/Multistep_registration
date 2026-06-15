package com.example.demo.controller;

import com.example.demo.document.EventDocument;
import com.example.demo.entity.Event;
import com.example.demo.repository.EventDocumentRepository;
import com.example.demo.repository.EventRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/events")
@CrossOrigin("*")
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EventDocumentRepository eventDocumentRepository;

    @PostMapping
    public Event addEvent(
            @RequestBody Event event) {

        Event savedEvent =
                eventRepository.save(event);

        EventDocument doc =
                new EventDocument();

        doc.setEventId(savedEvent.getId());
        doc.setTitle(savedEvent.getTitle());
        doc.setDescription(savedEvent.getDescription());
        doc.setPrice(savedEvent.getPrice());
        doc.setSeats(savedEvent.getSeats());
        doc.setEventDate(savedEvent.getEventDate());

        eventDocumentRepository.save(doc);

        return savedEvent;
    }

    @GetMapping
    public List<Event> getEvents() {

        return eventRepository.findAll();
    }

    @PutMapping("/{id}")
    public Event updateEvent(
            @PathVariable Long id,
            @RequestBody Event event) {

        event.setId(id);

        Event updatedEvent =
                eventRepository.save(event);

        EventDocument doc =
                eventDocumentRepository.findByEventId(id);

        if(doc != null) {

            doc.setTitle(updatedEvent.getTitle());
            doc.setDescription(updatedEvent.getDescription());
            doc.setPrice(updatedEvent.getPrice());
            doc.setSeats(updatedEvent.getSeats());
            doc.setEventDate(updatedEvent.getEventDate());

            eventDocumentRepository.save(doc);
        }

        return updatedEvent;
    }

    @DeleteMapping("/{id}")
    public String deleteEvent(
            @PathVariable Long id) {

        eventRepository.deleteById(id);

        EventDocument doc =
                eventDocumentRepository.findByEventId(id);

        if(doc != null) {

            eventDocumentRepository.delete(doc);
        }

        return "Deleted Successfully";
    }
}