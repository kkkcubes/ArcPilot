package com.arcpilot.arcpilot_backend.dto.recommendation;

import java.util.ArrayList;
import java.util.List;

public class WalletForecastResponse {

    private List<WalletForecastItem> timeline =
            new ArrayList<>();

    public WalletForecastResponse() {
    }

    public List<WalletForecastItem> getTimeline() {
        return timeline;
    }

    public void setTimeline(
            List<WalletForecastItem> timeline
    ) {
        this.timeline = timeline;
    }
}