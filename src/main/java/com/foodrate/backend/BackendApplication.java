package com.foodrate.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@EventListener(ApplicationReadyEvent.class)
	public void onReady() {
		System.out.println();
		System.out.println("==============================================");
		System.out.println("  FoodRate is running! Open in browser:");
		System.out.println("  http://localhost:8080");
		System.out.println("==============================================");
		System.out.println();
	}

}
