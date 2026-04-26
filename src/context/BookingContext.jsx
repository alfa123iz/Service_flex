import React, { createContext, useState, useCallback } from 'react'
import { bookingService } from '../services/bookingService'

export const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([])
  const [currentBooking, setCurrentBooking] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const createBooking = useCallback(async (bookingData, userId) => {
    setLoading(true)
    setError(null)
    try {
      const booking = await bookingService.createBooking(bookingData, userId)
      setCurrentBooking(booking)
      setBookings((prev) => [booking, ...prev])
      return booking
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchUserBookings = useCallback(async (userId) => {
    setLoading(true)
    setError(null)
    try {
      const userBookings = await bookingService.getUserBookings(userId)
      setBookings(userBookings)
      return userBookings
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchBookingDetails = useCallback(async (bookingId) => {
    setLoading(true)
    setError(null)
    try {
      const booking = await bookingService.getBooking(bookingId)
      setCurrentBooking(booking)
      return booking
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const cancelBooking = useCallback(async (bookingId) => {
    setLoading(true)
    setError(null)
    try {
      const updated = await bookingService.cancelBooking(bookingId)
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? updated : b))
      )
      if (currentBooking?.id === bookingId) {
        setCurrentBooking(updated)
      }
      return updated
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [currentBooking])

  const rescheduleBooking = useCallback(
    async (bookingId, newDate, newTimeSlot) => {
      setLoading(true)
      setError(null)
      try {
        const updated = await bookingService.rescheduleBooking(
          bookingId,
          newDate,
          newTimeSlot
        )
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? updated : b))
        )
        if (currentBooking?.id === bookingId) {
          setCurrentBooking(updated)
        }
        return updated
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [currentBooking]
  )

  const getAvailableSlots = useCallback(async (date, serviceType) => {
    setLoading(true)
    setError(null)
    try {
      const slots = await bookingService.getAvailableSlots(date, serviceType)
      return slots
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const submitReview = useCallback(async (bookingId, rating, comment) => {
    setLoading(true)
    setError(null)
    try {
      const updated = await bookingService.submitReview(bookingId, rating, comment)
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? updated : b))
      )
      if (currentBooking?.id === bookingId) {
        setCurrentBooking(updated)
      }
      return updated
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [currentBooking])

  const value = {
    bookings,
    currentBooking,
    loading,
    error,
    createBooking,
    fetchUserBookings,
    fetchBookingDetails,
    cancelBooking,
    rescheduleBooking,
    getAvailableSlots,
    submitReview,
  }

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}

// Custom hook for using booking context
export function useBooking() {
  const context = React.useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider')
  }
  return context
}
